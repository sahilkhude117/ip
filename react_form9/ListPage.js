function ListPage() {
  const items = ["HTML", "CSS", "JS", "React"];

  return (
    <div>
      <h2>List with Keys</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>   // Using Keys
        ))}
      </ul>
    </div>
  );
}

export default ListPage;
