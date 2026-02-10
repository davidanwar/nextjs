export default function ProductsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <h1>Hello from product layout</h1>
        {children}
      </body>
    </html>
  );
}
