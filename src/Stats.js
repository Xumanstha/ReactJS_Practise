export default function Stats({ items }) {
    if (!items.length) {
        return (
            <footer className="stats"><em>Start Adding Items to your packing List! 🚀</em></footer>
        );
    }
    const numItems = items.length;
    const packedItems = items.filter((item) => item.packed).length;
    const percentage = Math.round((packedItems / numItems) * 100);
    return (
        <footer className="stats">
            <em>{percentage === 100 ? "You got Everything! Ready to go ✈️" : `You have ${numItems} items in your list, and you have already packed ${percentage}%`}</em>
        </footer>
    );
}
