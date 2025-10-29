import AdminButton from "./AdminButton";
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useState, useRef } from "react";
import { 
    headingsPlugin,
    listsPlugin,
    quotePlugin,
    thematicBreakPlugin,
    markdownShortcutPlugin,
    MDXEditor,
} from '@mdxeditor/editor'
import '@mdxeditor/editor/style.css'


function MarkdownPanel({content, editable=true, onSave}) {
    const ref = useRef(null)
    const [isEditor, setIsEditor] = useState(false);
    const [dynamicContent, setDynamicContent] = useState(content);

    return (
        <div 
            onDoubleClick={() => {
                if(isEditor && editable) {
                    onSave(dynamicContent);
                }
                setIsEditor(!isEditor);
            }}
            className="markdown-panel fullwidth">
            {isEditor ? 
                <div className="border-gainsboro">
                    <MDXEditor 
                        plugins={[
                            headingsPlugin(),
                            listsPlugin(),
                            quotePlugin(),
                            thematicBreakPlugin(),
                            markdownShortcutPlugin()
                        ]}
                        ref={ref} 
                        markdown={dynamicContent} 
                        onChange={() => ref.current && setDynamicContent(ref.current.getMarkdown())} 
                    />
                </div> :
                <div>
                    <Markdown remarkPlugins={[remarkGfm]}>
                        {dynamicContent}
                    </Markdown>
                </div>
            }
        </div>
    );
}

export default MarkdownPanel;