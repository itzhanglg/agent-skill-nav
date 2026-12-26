import { Link } from 'react-router-dom';
import { Button } from '@client/src/components/ui/button';

const NotFound = () => {
  return (
    <main className="mx-auto flex max-w-[720px] flex-col items-start px-4 py-20 md:px-6">
      <div className="tnum text-xs uppercase tracking-widest text-primary">
        404 · NOT FOUND
      </div>
      <h1 className="font-display mt-3 text-3xl font-bold tracking-tight">
        没有找到这个页面
      </h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        地址可能有误，或者对应的技能条目已不在目录中。
      </p>
      <Button asChild className="mt-6">
        <Link to="/">返回技能目录</Link>
      </Button>
    </main>
  );
};

export default NotFound;
