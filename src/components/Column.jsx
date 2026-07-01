import {
    SortableContext,
    verticalListSortingStrategy
} from "@dnd-kit/sortable";

import TaskCard from "./TaskCard";

export default function Column({
    title,
    tasks,
    id
}) {
    return (

        <div className="bg-gray-100 rounded-xl p-4 w-full">

            <div className="flex justify-between mb-4">

                <h2 className="font-bold">
                    {title}
                </h2>

                <span>
                    {tasks.length}
                </span>

            </div>

            <SortableContext
                items={tasks}
                strategy={verticalListSortingStrategy}
            >

                {tasks.map(task => (

                    <TaskCard
                        key={task.id}
                        task={task}
                    />

                ))}

            </SortableContext>

        </div>

    );
}