import { cn } from "@/lib/utils";

const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 relative z-10", className)}
    >
      {children}
    </div>
  );
};

export default Container;
