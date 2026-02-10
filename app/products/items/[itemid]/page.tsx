interface ItemIdPageProps {
  params: Promise<{ itemid: string }>;
}

export default async function ItemIdPage({params}: ItemIdPageProps) {
  const { itemid } = await params;
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Hello from item id page</h1>
      <h2>Item id: {itemid}</h2>
    </div>
  );
}
