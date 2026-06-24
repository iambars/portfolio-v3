'use client';

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen py-20 text-white print:py-0">
      {children}

      <button
        onClick={() => window.print()}
        className="fixed right-4 bottom-4 z-50 rounded-md bg-white px-4 py-2 text-gray-800 transition-colors hover:cursor-pointer hover:bg-gray-200 print:hidden"
      >
        Print Resume
      </button>
    </div>
  );
}
