export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex !px-0 md:!px-4 !gap-6 pb-[calc(4rem+env(safe-area-inset-bottom))] md:!pb-2 relative items-center justify-center">
      {children}
    </div>
  );
}
