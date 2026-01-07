import NextLink from "next/link"


interface DocsNavProps {
    routes:{
        label?:string;
        pages:{
            title:string;
            slug:string;
            deprecated?:boolean;
            preview?:boolean;
            icon?:string;
        }[];
    }[];
}

export const DocsNav = ({routes}:DocsNavProps) => {
    return (
        <div className="w-full  ">
            <div className="flex flex-col gap-4 p-4 ">

            {routes.map((section,index) => (
                <div key={section.label?? index} className="mb-4 flex flex-col gap-2 py-2 px-3">
                    {section.label && (
                        <div className="">
                            <h4 className="text-sm font-medium text-gray-400">{section.label}</h4>
                            </div>
                    )}
                    {section.pages.map((page)=> (
                        <NextLink key={page.slug} href={page.slug} className="text-sm w-full text-gray-300 hover:text-white">{page.title}  </NextLink>
                    ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
