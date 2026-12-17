import React from "react";
import "./App.css";
import {
  IgrDataGrid,
  IgrDataGridModule,
  IgrTemplateCellInfo,
  IgrTemplateCellUpdatingEventArgs,
  IgrTemplateColumn,
  IgrTextColumn,
} from "igniteui-react-grids";

IgrDataGridModule.register();

function App() {
  const data = [
    { id: 1, name: "name 1" },
    { id: 2, name: "name 2" },
    { id: 3, name: "name 3" },
    { id: 4, name: "name 4" },
    { id: 5, name: "name 5" },
  ];

  function onTemplateCellUpdating(s: IgrTemplateColumn, e: IgrTemplateCellUpdatingEventArgs) {
    const content = e.content as HTMLDivElement;
    const info = e.cellInfo as IgrTemplateCellInfo;
    
    if (content.childElementCount === 0) {
      const controlContainer = document.createElement("div");
      controlContainer.style.display = "inline-flex";

      const buttonRight = document.createElement("button");
      buttonRight.textContent = info.rowItem.id;
      buttonRight.onclick = function () {
        console.log("buttonRight clicked", info.rowItem);
      };
      controlContainer.appendChild(buttonRight);
      
      const buttonLeft = document.createElement("button");
      buttonLeft.textContent = info.rowItem.name;
      buttonLeft.onclick = function () {
        console.log("buttonLeft clicked", info.rowItem);
      };
      controlContainer.appendChild(buttonLeft);
      content.appendChild(controlContainer);
    }
  }

  return (
    <div style={{ height: "500px", width: "500px", margin: "1rem" }}>
      <IgrDataGrid dataSource={data} autoGenerateColumns="false">
        <IgrTextColumn field="id" headerText="ID 列"></IgrTextColumn>
        <IgrTextColumn field="name" headerText="名前列"></IgrTextColumn>
        <IgrTemplateColumn
          field="template"
          headerText="テンプレート列"
          cellUpdating={onTemplateCellUpdating}
        >
        </IgrTemplateColumn>
      </IgrDataGrid>
    </div>
  );
}

export default App;
