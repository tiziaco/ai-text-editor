import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';

export const taskListConfig = TaskList;
export const taskItemConfig = TaskItem.configure({
	nested: true,
});
