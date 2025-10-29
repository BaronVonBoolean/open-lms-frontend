import { useEffect, useState } from "react";
import "./ItemList.css";
import ListItem from "./ListItem";
function ItemList({onItemSelect, items, mode}) { 
    return <div className="list-container fullwidth">
        {
            items.map((module) => (
                <ListItem 
                    item={module}
                    onClick={onItemSelect}
                    mode={mode}
                />
            ))
        }
    </div>;    
}

export default ItemList;