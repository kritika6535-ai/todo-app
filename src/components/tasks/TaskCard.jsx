import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  LuCalendar,
  LuClock,
  LuStar,
  LuEllipsisVertical,
  LuPencil,
  LuCopy,
  LuArchive,
  LuTrash2,
  LuSquareCheck,
  LuCircle,
  LuLoader
} from 'react-icons/lu';
import { Card, Badge, Dropdown, Checkbox } from '../ui';
import { cn } from '../../utils/helpers';
import { formatDate, PRIORITY_CONFIG, STATUS_CONFIG, TASK_STATUS } from '../../data/constants';
import { getDueDateLabel } from '../../utils/helpers';

export const TaskCard = ({
  task,
  onEdit,
  onDelete,
  onDuplicate,
  onArchive,
  onToggleComplete,
  onToggleFavorite,
  view = 'list',
  selectable = true,
  selected = false,
  onSelect
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: task.id,
    disabled: !selectable
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  };

  const priorityConfig = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const statusConfig = STATUS_CONFIG[task.status] || STATUS_CONFIG.pending;
  const dueDateLabel = getDueDateLabel(task.dueDate);
  const isOverdue = dueDateLabel?.startsWith('Overdue');

  const menuItems = [
    { label: 'Edit', icon: LuPencil, onClick: () => onEdit?.(task) },
    { label: 'Duplicate', icon: LuCopy, onClick: () => onDuplicate?.(task.id) },
    { label: 'Archive', icon: LuArchive, onClick: () => onArchive?.(task.id) },
    { divider: true },
    { label: 'Delete', icon: LuTrash2, onClick: () => onDelete?.(task.id), danger: true }
  ];

  const getStatusIcon = () => {
    switch (task.status) {
      case TASK_STATUS.COMPLETED:
        return <LuSquareCheck className="w-5 h-5 text-success-500" />;
      case TASK_STATUS.IN_PROGRESS:
        return <LuLoader className="w-5 h-5 text-primary-500 animate-spin" />;
      default:
        return <LuCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  if (view === 'grid') {
    return (
      <motion.div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
      >
        <Card
          hoverable
          className={cn('p-4', selected && 'ring-2 ring-primary-500')}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              {selectable && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect?.(task.id);
                  }}
                  className="p-1"
                >
                  <Checkbox checked={selected} />
                </button>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleComplete?.(task.id);
                }}
                className="p-1"
              >
                {getStatusIcon()}
              </button>
            </div>
            <div className="flex items-center gap-2">
              {task.favorite && (
                <LuStar className="w-4 h-4 text-warning-500 fill-warning-500" />
              )}
              <Dropdown
                trigger={
                  <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <LuEllipsisVertical className="w-4 h-4 text-gray-400" />
                  </button>
                }
                items={menuItems}
                align="right"
              />
            </div>
          </div>

          <h3 className={cn('font-medium text-gray-900 dark:text-white mb-2 line-clamp-2', task.status === TASK_STATUS.COMPLETED && 'line-through opacity-60')}>
            {task.title}
          </h3>

          {task.description && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-2 flex-wrap mb-3">
            <Badge variant="default" dot dotColor={priorityConfig.dotColor}>
              {priorityConfig.label}
            </Badge>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            {task.dueDate && (
              <span className={cn('flex items-center gap-1', isOverdue && 'text-error-500')}>
                <LuCalendar className="w-4 h-4" />
                {dueDateLabel}
              </span>
            )}
            {task.dueTime && (
              <span className="flex items-center gap-1">
                <LuClock className="w-4 h-4" />
                {task.dueTime}
              </span>
            )}
          </div>

          {task.tags && task.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {task.tags.slice(0, 3).map((tag, idx) => (
                <Badge key={idx} variant="primary" size="sm">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <Card
        hoverable
        className={cn(
          'px-4 py-3',
          selected && 'ring-2 ring-primary-500',
          isDragging && 'shadow-soft-lg'
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex items-center gap-3">
          {selectable && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect?.(task.id);
              }}
              className="flex-shrink-0"
            >
              <Checkbox checked={selected} />
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete?.(task.id);
            }}
            className="flex-shrink-0"
          >
            {getStatusIcon()}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className={cn(
                'font-medium text-gray-900 dark:text-white truncate',
                task.status === TASK_STATUS.COMPLETED && 'line-through opacity-60'
              )}>
                {task.title}
              </h3>
              {task.favorite && (
                <LuStar className="w-4 h-4 text-warning-500 fill-warning-500 flex-shrink-0" />
              )}
            </div>

            <div className="flex items-center gap-3 mt-1 text-sm text-gray-500 dark:text-gray-400">
              <Badge variant="default" dot dotColor={priorityConfig.dotColor} size="sm">
                {priorityConfig.label}
              </Badge>

              {task.dueDate && (
                <span className={cn('flex items-center gap-1', isOverdue && 'text-error-500')}>
                  <LuCalendar className="w-3.5 h-3.5" />
                  {dueDateLabel}
                </span>
              )}

              {task.dueTime && (
                <span className="flex items-center gap-1">
                  <LuClock className="w-3.5 h-3.5" />
                  {task.dueTime}
                </span>
              )}

              {task.tags && task.tags.length > 0 && (
                <span className="flex items-center gap-1">
                  {task.tags.slice(0, 2).map((tag, idx) => (
                    <Badge key={idx} variant="primary" size="sm">
                      {tag}
                    </Badge>
                  ))}
                  {task.tags.length > 2 && (
                    <span className="text-xs text-gray-400">+{task.tags.length - 2}</span>
                  )}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Dropdown
              trigger={
                <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                  <LuEllipsisVertical className="w-4 h-4 text-gray-400" />
                </button>
              }
              items={menuItems}
              align="right"
            />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
