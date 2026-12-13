export default function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-[91%] max-w-[1240px]">{children}</div>;
}
