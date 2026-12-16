export default async function BlogPage() {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  return (
    <div>
      <div>Blog Page</div>
      <div>Welcome to the Blog Page </div>
    </div>
  );
}
