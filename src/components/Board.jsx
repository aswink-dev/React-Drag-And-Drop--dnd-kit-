import { useState } from "react";

import {
    DndContext,
    closestCenter
} from "@dnd-kit/core";

import {
    arrayMove
} from "@dnd-kit/sortable";

import Column from "./Column";

import { initialTasks } from "../data/tasks";

export default function Board() {

    const [columns, setColumns] = useState(initialTasks);

    function findContainer(id) {

        if (columns[id]) return id;

        return Object.keys(columns).find((key) =>
            columns[key].some(task => task.id === id)
        );

    }

    function handleDragEnd(event) {

        const { active, over } = event;

        if (!over) return;

        const activeContainer = findContainer(active.id);
        const overContainer = findContainer(over.id);

        if (!activeContainer || !overContainer) return;

        if (activeContainer === overContainer) {

            const oldIndex = columns[activeContainer].findIndex(
                task => task.id === active.id
            );

            const newIndex = columns[overContainer].findIndex(
                task => task.id === over.id
            );

            setColumns({
                ...columns,
                [activeContainer]: arrayMove(
                    columns[activeContainer],
                    oldIndex,
                    newIndex
                )
            });

        } else {

            const activeItems = [...columns[activeContainer]];
            const overItems = [...columns[overContainer]];

            const activeIndex = activeItems.findIndex(
                item => item.id === active.id
            );

            const [removed] = activeItems.splice(activeIndex, 1);

            overItems.push(removed);

            setColumns({
                ...columns,
                [activeContainer]: activeItems,
                [overContainer]: overItems
            });

        }

    }

    return (

        <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >

            <div className="grid md:grid-cols-3 gap-6">

                <Column
                    id="todo"
                    title="📝 To Do"
                    tasks={columns.todo}
                />

                <Column
                    id="progress"
                    title="🚀 In Progress"
                    tasks={columns.progress}
                />

                <Column
                    id="completed"
                    title="✅ Completed"
                    tasks={columns.completed}
                />

            </div>

        </DndContext>

    );

}