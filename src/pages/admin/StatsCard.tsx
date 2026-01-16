export function StatsCard({ label, value, icon: Icon, change }: any) {
    return (
        <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center justify-between mb-3">
            <Icon className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs font-medium text-emerald-600">{change}</span>
        </div>
        <p className="text-2xl font-semibold mb-1">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
        </div>
    );
}