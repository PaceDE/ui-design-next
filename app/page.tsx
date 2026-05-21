"use client";

import Button from "@/components/button/Button";
import PageAnimation from "@/layout/PageAnimation";

export default function Home() {
  return (
    <PageAnimation>
      <main className="flex flex-col gap-4 justify-center items-center absolute left-1/2 -translate-x-1/2 translate-y-1/2 ">

        <p className="text-[#a0a0a0] text-sm tracking-widest uppercase">Select a task to preview</p>

        <div className="flex gap-8">
          <Button to="/task1" theme="green" customStyle="w-60! h-40!" variant="heading">
            Task 1
          </Button>

          <Button to="/task2" customStyle="w-60! h-40!" variant="heading">
            Task 2
          </Button>
        </div>

      </main>
    </PageAnimation>
  );
}