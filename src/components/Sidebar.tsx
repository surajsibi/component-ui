

import { DocsNav } from "./DocsNav";
import { primitivesRoutes } from "./ComponentsRoutes";



export default function Sidebar() {

    return (
      <div className="fixed left-0 top-18 w-64 h-[calc(100vh-4.5rem)] bg-gray-900 border-r border-gray-800 overflow-y-auto sidebar-scroll">
        <DocsNav routes={primitivesRoutes} />
      </div>
    );
}