const format = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export function PostDate({ date }: { date: string }) {
  return (
    <time dateTime={date} className="block whitespace-nowrap text-muted">
      {format.format(new Date(date))}
    </time>
  );
}
