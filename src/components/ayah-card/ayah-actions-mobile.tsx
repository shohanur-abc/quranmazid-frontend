"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Ellipsis } from "lucide-react";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger, } from "@/components/ui/drawer";
import { ayahActions } from "./actions";



export function AyahActionsMobile({ ...props }: React.ComponentProps<"div">) {
    return (
        <div {...props} >
            <Drawer>
                <DrawerTrigger asChild>
                    <Button variant="ghost" size="icon" >
                        <Ellipsis className="size-5" strokeWidth={2.5} />
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <DrawerHeader className="sr-only">
                        <DrawerTitle>Ayah actions</DrawerTitle>
                        <DrawerDescription>Ayah actions menu</DrawerDescription>
                    </DrawerHeader>

                    <div className="space-y-0 pb-8 pt-4">
                        {ayahActions.map((action) => (
                            <Button
                                key={action.label}
                                variant="ghost"
                                onClick={action.onClick}
                                disabled={action.disabled}
                                className="flex w-full items-center justify-start gap-4 rounded-none px-4 py-2 hover:bg-transparent "
                            >
                                <span className="shrink-0">{action.icon}</span>
                                <span>{action.label}</span>
                            </Button>
                        ))}
                    </div>
                </DrawerContent>
            </Drawer>
        </div>
    );
}
