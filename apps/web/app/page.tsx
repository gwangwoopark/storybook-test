import { Button } from "@workspace/ui/components/button"
import { Icon } from "@workspace/ui/components/icon"
import { Home, Star, Settings, Heart, Plus } from "@workspace/ui/icons"

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-6">
        <h1 className="text-3xl font-bold">Hello World</h1>
        <p className="text-muted-foreground">Using Poppins as primary font</p>
        
        {/* Font Examples */}
        <div className="flex flex-col items-center gap-4 p-6 border rounded-lg">
          <h2 className="text-xl font-semibold">Font Showcase</h2>
          <p className="font-primary">This is Primary font (Poppins - English/Latin text)</p>
          <p className="font-secondary">이것은 Secondary 폰트입니다 (Pretendard - 한국어 텍스트)</p>
          <p className="font-secondary font-medium">보조 폰트로 표시되는 한국어</p>
          <p className="font-mono text-sm">Geist Mono (monospace)</p>
          
          <div className="pt-2 text-sm text-muted-foreground">
            <p>No font class = Default: {'{'}fallback to system fonts{'}'}</p>
          </div>
        </div>

        {/* Icon Examples */}
        <div className="flex items-center gap-4">
          <Icon icon={Home} size="sm" />
          <Icon icon={Star} size="md" variant="primary" />
          <Icon icon={Heart} size="lg" variant="destructive" />
          <Icon icon={Settings} size="xl" variant="muted" />
        </div>

        {/* Button with Icons */}
        <div className="flex gap-3">
          <Button size="sm" className="gap-2">
            <Icon icon={Plus} size="xs" />
            Add Item
          </Button>
          <Button variant="outline" className="gap-2">
            <Icon icon={Heart} size="sm" />
            Like
          </Button>
          <Button variant="secondary" className="gap-2 font-secondary">
            설정
            <Icon icon={Settings} size="sm" />
          </Button>
        </div>
      </div>
    </div>
  )
}
