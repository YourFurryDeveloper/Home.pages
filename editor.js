// CODE EDITOR
let fullCode = "";

require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.34.0/min/vs' }});
require(['vs/editor/editor.main'], function() {
    monaco.editor.defineTheme('myDarkTheme', {
        base: 'vs-dark',
        inherit: true,
        rules: [
            { background: '1E1E1E', foreground: 'D4D4D4' }
        ],
        colors: {
            'editor.background': '#1E1E1E',
            'editor.foreground': '#D4D4D4',
            'editorCursor.foreground': '#FFFFFF',
        }
    });

    monaco.editor.setTheme('myDarkTheme');

    editor = monaco.editor.create(document.getElementById("txteditor"), {
        language: "html",
        base: "vs-dark",
        automaticLayout: true
    });

    function onInputChanged() {
        const value = editor.getValue();
        fullCode = value;
        localStorage.setItem("qhtm.lastCodeSave", value);
        //document.previewarea.document.body.innerHTML = value;
        previewarea.document.open();
        previewarea.document.write(value);
        previewarea.document.close();
    }

    editor.onDidChangeModelContent(onInputChanged);
});

function setEditorCode(codevalue) {
    editor.setValue(codevalue);
}

function openOutputTab() {
    window.open("fullscreenoutput.html", "_blank");
}

window.onload = (event) => {
    setEditorCode(localStorage.getItem("qhtm.lastCodeSave"));
    document.previewarea.document.body.height = "100%";
};
