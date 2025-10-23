import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import ExportButton from "@/components/ExportButton";
import FilterPanel from "@/components/FilterPanel";
import { Asset } from "@/types/entities";
import { Package, Monitor, Home, Car } from "lucide-react";

const mockAssets: Asset[] = [
  {
    id: "a1",
    name: "Office Equipment Suite",
    type: "equipment",
    purchaseDate: "2022-01-15",
    purchasePrice: 45000,
    currentValue: 32000,
    depreciationRate: 15,
    owner: "company",
  },
  {
    id: "a2",
    name: "Software Licenses",
    type: "software",
    purchaseDate: "2023-06-01",
    purchasePrice: 25000,
    currentValue: 18000,
    depreciationRate: 20,
    owner: "company",
  },
  {
    id: "a3",
    name: "Company Vehicle",
    type: "vehicle",
    purchaseDate: "2021-09-20",
    purchasePrice: 35000,
    currentValue: 22000,
    depreciationRate: 12,
    owner: "company",
  },
];

const typeIcons = {
  equipment: Package,
  software: Monitor,
  property: Home,
  vehicle: Car,
  other: Package,
};

export default function Assets() {
  const totalPurchaseValue = mockAssets.reduce((sum, a) => sum + a.purchasePrice, 0);
  const totalCurrentValue = mockAssets.reduce((sum, a) => sum + a.currentValue, 0);
  const totalDepreciation = totalPurchaseValue - totalCurrentValue;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Assets</h1>
            <p className="text-muted-foreground mt-1">
              Track company assets and depreciation
            </p>
          </div>
          <div className="flex gap-2">
            <FilterPanel />
            <ExportButton data={mockAssets} filename="assets-data" />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Assets</p>
            <p className="text-3xl font-bold text-foreground">{mockAssets.length}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Current Value</p>
            <p className="text-3xl font-bold text-success">
              ${totalCurrentValue.toLocaleString()}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Depreciation</p>
            <p className="text-3xl font-bold text-destructive">
              -${totalDepreciation.toLocaleString()}
            </p>
          </Card>
        </div>

        {/* Asset Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockAssets.map((asset) => {
            const Icon = typeIcons[asset.type];
            const depreciationPercent =
              ((asset.purchasePrice - asset.currentValue) / asset.purchasePrice) * 100;

            return (
              <Card key={asset.id} className="p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">{asset.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">{asset.type}</p>
                    </div>
                  </div>
                  <Badge variant="outline">{asset.owner}</Badge>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Purchase Price</span>
                    <span className="font-semibold text-foreground">
                      ${asset.purchasePrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Current Value</span>
                    <span className="font-semibold text-success">
                      ${asset.currentValue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Purchase Date</span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(asset.purchaseDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Depreciation</span>
                    <span className="text-sm font-semibold text-destructive">
                      {depreciationPercent.toFixed(1)}%
                    </span>
                  </div>
                  <Progress value={depreciationPercent} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    Annual rate: {asset.depreciationRate}%
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
