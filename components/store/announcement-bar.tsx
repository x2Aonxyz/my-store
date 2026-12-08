import { cn } from "cn";

type AnnouncementBarProps = {
  messages: string[];
  className?: string;
};

// แถบข่าวบนสุดของร้าน — ใส่ได้หลายข้อความ บนมือถือแสดงแค่ข้อความแรก
export function AnnouncementBar({ messages, className }: AnnouncementBarProps) {
  if (messages.length === 0) return null;

  return (
    <div className={cn("bg-shelf text-shelf-foreground", className)}>
      <ul className="mx-auto flex max-w-6xl items-center justify-center gap-6 px-4 py-2 text-xs sm:text-sm">
        {messages.map((message, i) => (
          <li key={message} className={cn("text-center", i > 0 && "hidden md:block")}>
            {message}
          </li>
        ))}
      </ul>
    </div>
  );
}
