import TaskChecklist from '@/components/TaskChecklist';

export default function Home() {
  return (
    <main 
      className="min-h-screen py-8 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/background.jpg')",
      }}
    >
      <div className="backdrop-blur-sm min-h-screen py-8">
        <TaskChecklist />
      </div>
    </main>
  );
}
