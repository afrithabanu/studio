import { Calculator } from '@/components/calculator';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background font-sans">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-foreground">
          Calculated Precision
        </h1>
        <p className="text-muted-foreground mt-2">Your friendly neighborhood scientific calculator.</p>
      </div>
      <Calculator />
    </main>
  );
}
