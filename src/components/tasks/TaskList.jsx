import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
  rectSortingStrategy
} from '@dnd-kit/sortable';
import {
  LuLayoutList,
  LuLayoutGrid,
  LuKanban,
  LuFilter,
  LuArrowDownUp,
  LuChevronDown,
  LuSearch,
  LuTriangleAlert,
  LuSquareCheck,
  LuLoader
} from 'react-icons/lu';
import { TaskCard } from './TaskCard';
import { Button, Input, Dropdown, Badge, EmptyState } from '../ui';
import { useTask } from '../../context/TaskContext';
import { TASK_STATUS, SORT_OPTIONS } from '../../data/constants';
import { filterTasks, sortBy, cn } from '../../utils/helpers';

const viewModes = [
  { id: 'list', icon: LuLayoutList, label: 'List' },
  { id: 'grid', icon: LuLayoutGrid, label: 'Grid' },
  { id: 'kanban', icon: LuKanban, label: 'Kanban' }
];

const filterOptions = [
  { label: 'All Tasks', value: 'all', field: 'status' },
  { label: 'Pending', value: TASK_STATUS.PENDING, field: 'status' },
  { label: 'In Progress', value: TASK_STATUS.IN_PROGRESS, field: 'status' },
  { label: 'Completed', value: TASK_STATUS.COMPLETED, field: 'status' },
  { label: 'High Priority', value: 'high', field: 'priority' },
  { label: 'Overdue', value: 'overdue', field: 'dueDate' },
  { label: 'Today', value: 'today', field: 'dueDate' }
];

export const TaskList = ({ onEditTask }) => {
  const {
    tasks,
    selectedTasks,
    selectTask,
    selectAllTasks,
    clearSelection,
    filters,
    setFilters,
    sort,
    setSort,
    deleteTask,
    duplicateTask,
    archiveTask,
    toggleComplete,
    toggleFavorite,
    bulkDelete,
    bulkComplete,
    reorderTasks
  } = useTask();

  const [viewMode, setViewMode] = useState('list');
  const [activeFilter, setActiveFilter] = useState({ field: 'status', value: 'all' });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10
      }
    }),
    useSensor(KeyboardSensor)
  );

  const filteredTasks = useMemo(() => {
    let result = filterTasks(tasks, filters);
    result = sortBy(result, sort.value, sort.order);
    return result;
  }, [tasks, filters, sort]);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = tasks.findIndex(t => t.id === active.id);
      const newIndex = tasks.findIndex(t => t.id === over.id);
      reorderTasks(arrayMove(tasks, oldIndex, newIndex));
    }
  };

  const handleSelectAll = () => {
    if (selectedTasks.length === filteredTasks.length) {
      clearSelection();
    } else {
      selectAllTasks(filteredTasks.map(t => t.id));
    }
  };

  const handleBulkAction = (action) => {
    if (action === 'delete') {
      bulkDelete(selectedTasks);
    } else if (action === 'complete') {
      bulkComplete(selectedTasks);
    }
  };

  const sortedItems = filteredTasks.map(t => t.id);

  const KanbanView = () => {
    const columns = [
      { id: TASK_STATUS.PENDING, title: 'Pending', icon: LuTriangleAlert, color: 'text-gray-500' },
      { id: TASK_STATUS.IN_PROGRESS, title: 'In Progress', icon: LuLoader, color: 'text-primary-500' },
      { id: TASK_STATUS.COMPLETED, title: 'Completed', icon: LuSquareCheck, color: 'text-success-500' }
    ];

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map(column => {
          const columnTasks = filteredTasks.filter(t => t.status === column.id);
          return (
            <div
              key={column.id}
              className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <column.icon className={cn('w-5 h-5', column.color)} />
                <h3 className="font-semibold text-gray-900 dark:text-white">{column.title}</h3>
                <Badge variant="default" size="sm">{columnTasks.length}</Badge>
              </div>
              <div className="space-y-3">
                <AnimatePresence>
                  {columnTasks.length === 0 ? (
                    <div className="text-center py-8 text-gray-400 text-sm">
                      No tasks
                    </div>
                  ) : (
                    columnTasks.map(task => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        view="grid"
                        onEdit={onEditTask}
                        onDelete={deleteTask}
                        onDuplicate={duplicateTask}
                        onArchive={archiveTask}
                        onToggleComplete={toggleComplete}
                        onToggleFavorite={toggleFavorite}
                        selectable
                        selected={selectedTasks.includes(task.id)}
                        onSelect={selectTask}
                      />
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-gray-800 border-0 rounded-xl text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          />
        </div>

        <div className="flex items-center gap-2 justify-between sm:justify-start">
          <Dropdown
            trigger={
              <Button variant="secondary" icon={LuFilter}>
                Filter
                <LuChevronDown className="w-4 h-4 ml-1" />
              </Button>
            }
            items={filterOptions.map(opt => ({
              label: opt.label,
              onClick: () => {
                setActiveFilter({ field: opt.field, value: opt.value });
                setFilters({ ...filters, [opt.field]: opt.value });
              }
            }))}
            align="right"
          />

          <Dropdown
            trigger={
              <Button variant="secondary" icon={LuArrowDownUp}>
                Sort
                <LuChevronDown className="w-4 h-4 ml-1" />
              </Button>
            }
            items={SORT_OPTIONS.map(opt => ({
              label: opt.label,
              onClick: () => setSort({ value: opt.value, order: opt.order })
            }))}
            align="right"
          />

          <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            {viewModes.map(mode => (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-200',
                  viewMode === mode.id
                    ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-gray-100'
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                )}
                title={mode.label}
              >
                <mode.icon className="w-4 h-4" />
                <span className="hidden sm:inline text-sm">{mode.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedTasks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex items-center justify-between p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl"
        >
          <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
            {selectedTasks.length} selected
            <button
              onClick={handleSelectAll}
              className="ml-2 underline hover:no-underline text-primary-600 dark:text-primary-400"
            >
              {selectedTasks.length === filteredTasks.length ? 'Deselect all' : 'Select all'}
            </button>
          </span>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="ghost" onClick={() => handleBulkAction('complete')}>
              Mark Complete
            </Button>
            <Button size="sm" variant="danger" onClick={() => handleBulkAction('delete')}>
              Delete
            </Button>
          </div>
        </motion.div>
      )}

      {viewMode === 'kanban' ? (
        <KanbanView />
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={sortedItems}
            strategy={viewMode === 'grid' ? rectSortingStrategy : verticalListSortingStrategy}
          >
            <div className={cn(
              viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4' : 'space-y-2'
            )}>
              <AnimatePresence>
                {filteredTasks.length === 0 ? (
                  <div className="col-span-full">
                    <EmptyState
                      icon={LuSquareCheck}
                      title="No tasks found"
                      description="Start by creating a new task or adjust your filters"
                    />
                  </div>
                ) : (
                  filteredTasks.map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      view={viewMode}
                      onEdit={onEditTask}
                      onDelete={deleteTask}
                      onDuplicate={duplicateTask}
                      onArchive={archiveTask}
                      onToggleComplete={toggleComplete}
                      onToggleFavorite={toggleFavorite}
                      selectable
                      selected={selectedTasks.includes(task.id)}
                      onSelect={selectTask}
                    />
                  ))
                )}
              </AnimatePresence>
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
};
