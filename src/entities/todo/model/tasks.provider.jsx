import { useMemo } from "react";
import { TasksContext } from "./tasks.context";
import useIncompleteTaskScroll from "./useIncompleteTaskScroll";
import useTasks from "./useTasks";

export const TasksProvider = (props) => {
	const { children } = props;

	const {
		tasks,
		filteredTasks,
		deleteTask,
		deleteAllTasks,
		toggleTaskComplete,
		searchQuery,
		setSearchQuery,
		newTaskInputRef,
		addTask,
		disappearingTaskId,
		appearingTaskId,
	} = useTasks();

	const { firstIncompleteTaskRef, firstIncompleteTaskId } =
		useIncompleteTaskScroll(tasks);

	const value = useMemo(
		() => ({
			tasks,
			filteredTasks,
			deleteTask,
			deleteAllTasks,
			toggleTaskComplete,
			searchQuery,
			setSearchQuery,
			newTaskInputRef,
			addTask,
			disappearingTaskId,
			appearingTaskId,
			firstIncompleteTaskRef,
			firstIncompleteTaskId,
		}),
		[
			tasks,
			filteredTasks,
			deleteTask,
			deleteAllTasks,
			toggleTaskComplete,
			searchQuery,
			setSearchQuery,
			newTaskInputRef,
			addTask,
			disappearingTaskId,
			appearingTaskId,
			firstIncompleteTaskRef,
			firstIncompleteTaskId,
		],
	);

	return (
		<TasksContext.Provider value={value}>{children}</TasksContext.Provider>
	);
};
