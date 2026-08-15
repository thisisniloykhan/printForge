import { JSX } from "react";
import Form from "next/form";
import { Search } from "lucide-react";
import { getModels, getModelsByQuery } from "@/app/lib/models";
import type { Model, ModelsPageProps } from "@/app/types";
import ModelsGrid from "../components/ModelsGrid";
import { Button } from "@/app/components/ui/button";

export default async function ModelsPage({
  searchParams,
}: ModelsPageProps): Promise<JSX.Element> {
  const query = (await searchParams)?.query?.toLowerCase() || "";
  const filteredModels: Model[] = query
    ? await getModelsByQuery(query)
    : await getModels();

  return (
    <>
      <div className="container px-2 xs:px-4 sm:px-6 md:px-8 py-8 mx-auto">
        <Form
          action="/3d-models"
          className="w-full flex items-center gap-2  md:max-w-2xl"
        >
          <label htmlFor="query" className="sr-only">
            Search 3D models
          </label>
          <input
            id="query"
            type="search"
            name="query"
            placeholder="E.g. dragon"
            autoComplete="off"
            defaultValue=""
            className="flex-1 min-w-0 h-12 px-5 text-sm placeholder-muted-foreground border border-border rounded-lg focus:border-border-2 focus:outline-none focus:ring-0 md:text-base shadow-[0_3px_6px_-2px_rgba(0,0,0,0.2)] dark:shadow-[0_3px_6px_-2px_rgba(255,255,255,0.12)] transition-all duration-200 hover:bg-accent/50 hover:text-orange-accent hover:scale-[1.03] active:translate-y-0.5"
          />
          <Button
            type="submit"
            variant="ghost"
            className="h-12 w-12 p-0 rounded-lg border border-border shrink-0 xs:w-auto xs:px-5 xs:gap-2 shadow-[0_3px_6px_-2px_rgba(0,0,0,0.2)] dark:shadow-[0_3px_6px_-2px_rgba(255,255,255,0.12)] transition-all duration-200 hover:bg-accent/50 hover:text-orange-accent hover:scale-[1.06] active:translate-y-0.5"
          >
            <Search className="size-4 xs:hidden" />
            <span className="hidden xs:inline">Search</span>
          </Button>
        </Form>
      </div>

      <ModelsGrid title="3D Models" models={filteredModels} />
    </>
  );
}
