export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="w-full md:!w-5/6 lg:!w-2/3">{children}</div>;
}
