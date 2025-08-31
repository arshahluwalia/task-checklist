import TaskChecklist from '@/components/TaskChecklist';

export default function Home() {
  return (
    <>
      <div 
        className="fixed inset-0 bg-fixed bg-center bg-no-repeat bg-cover backdrop-blur-sm"
        style={{
          backgroundImage: "url('/background.jpg')",
        }}
      />
      <main className="relative min-h-screen py-8">
        <TaskChecklist />
      </main>
    </>
  );
}
