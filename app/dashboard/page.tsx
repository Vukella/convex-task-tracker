"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useConvexAuth } from "convex/react";
import { Id } from "../../convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserButton } from "@clerk/nextjs";

const STATUS_COLUMNS = [
  { key: "todo", label: "To Do" },
  { key: "in_progress", label: "In Progress" },
  { key: "done", label: "Done" },
] as const;

const STATUS_COLORS: Record<string, string> = {
  todo: "secondary",
  in_progress: "default",
  done: "outline",
};

export default function Dashboard() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const projects = useQuery(api.projects.list);
  const [selectedProjectId, setSelectedProjectId] = useState<Id<"projects"> | null>(null);
  const tasks = useQuery(
    api.tasks.listByProject,
    selectedProjectId ? { projectId: selectedProjectId } : "skip"
  );

  const createProject = useMutation(api.projects.create);
  const createTask = useMutation(api.tasks.create);
  const updateStatus = useMutation(api.tasks.updateStatus);
  const removeTask = useMutation(api.tasks.remove);

  const [newProjectName, setNewProjectName] = useState("");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [projectDialogOpen, setProjectDialogOpen] = useState(false);
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);

  if (isLoading) return <p className="p-8">Loading...</p>;
  if (!isAuthenticated) return <p className="p-8">Please sign in.</p>;

  const selectedProject = projects?.find((p) => p._id === selectedProjectId);

  async function handleCreateProject() {
    if (!newProjectName.trim()) return;
    await createProject({ name: newProjectName.trim() });
    setNewProjectName("");
    setProjectDialogOpen(false);
  }

  async function handleCreateTask() {
    if (!newTaskTitle.trim() || !selectedProjectId) return;
    await createTask({ title: newTaskTitle.trim(), projectId: selectedProjectId });
    setNewTaskTitle("");
    setTaskDialogOpen(false);
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r p-4 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="font-bold text-lg">Task Tracker</h1>
          <UserButton />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">Projects</span>
          <Dialog open={projectDialogOpen} onOpenChange={setProjectDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm">+ New</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Project</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4 pt-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="project-name">Name</Label>
                  <Input
                    id="project-name"
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleCreateProject()}
                    placeholder="My project"
                  />
                </div>
                <Button onClick={handleCreateProject}>Create</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <nav className="flex flex-col gap-1">
          {projects?.map((project) => (
            <button
              key={project._id}
              onClick={() => setSelectedProjectId(project._id)}
              className={`text-left px-3 py-2 rounded-md text-sm transition-colors ${
                selectedProjectId === project._id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {project.name}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main area */}
      <main className="flex-1 p-6 overflow-auto">
        {!selectedProject ? (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Select a project or create one
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{selectedProject.name}</h2>
              <Dialog open={taskDialogOpen} onOpenChange={setTaskDialogOpen}>
                <DialogTrigger asChild>
                  <Button>+ Add Task</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>New Task</DialogTitle>
                  </DialogHeader>
                  <div className="flex flex-col gap-4 pt-2">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="task-title">Title</Label>
                      <Input
                        id="task-title"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleCreateTask()}
                        placeholder="Task title"
                      />
                    </div>
                    <Button onClick={handleCreateTask}>Create</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Kanban columns */}
            <div className="grid grid-cols-3 gap-4">
              {STATUS_COLUMNS.map((col) => (
                <div key={col.key} className="flex flex-col gap-3">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                    {col.label}
                  </h3>
                  {tasks
                    ?.filter((t) => t.status === col.key)
                    .map((task) => (
                      <Card key={task._id} className="shadow-sm">
                        <CardHeader className="p-4 pb-2">
                          <CardTitle className="text-sm font-medium">{task.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 flex flex-col gap-2">
                          <Badge variant={STATUS_COLORS[task.status] as any}>
                            {col.label}
                          </Badge>
                          <div className="flex gap-1 flex-wrap">
                            {STATUS_COLUMNS.filter((c) => c.key !== task.status).map((c) => (
                              <Button
                                key={c.key}
                                variant="outline"
                                size="sm"
                                className="text-xs h-7"
                                onClick={() => updateStatus({ id: task._id, status: c.key })}
                              >
                                → {c.label}
                              </Button>
                            ))}
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-xs h-7 text-destructive"
                              onClick={() => removeTask({ id: task._id })}
                            >
                              Delete
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}