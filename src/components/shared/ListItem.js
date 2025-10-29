import MarkdownPanel from "./MarkdownPanel";
function ListItem({ item, onClick, mode="expanded" }) {
    return (
        <div className="list-item fullwidth" onClick={() => onClick(item)}>
            <h5>{item.title}</h5>
            {mode === "expanded" && <MarkdownPanel
                content={item.description}
                editable={false}
            />}
        </div>
    );
}

export default ListItem;