import type { DataSource } from "./DataSourceRegistry";
export function attributionLine(source:DataSource):string { const name=source.label.trim()||source.id; return source.license?name+" — "+source.license:name; }
export function shouldShowAttribution(source:DataSource):boolean { return source.attributionRequired; }