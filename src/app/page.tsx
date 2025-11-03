import { TaskManager } from "./components";
import { AuthGuard } from "./components/AuthGuard";

// cache
export const dynamic = "force-dynamic";

// component
export default function Home() {
  // return
  return (
    <AuthGuard>
      <TaskManager />
    </AuthGuard>
  );
}
