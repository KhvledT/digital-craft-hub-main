import { motion } from 'framer-motion';
import { User, Mail, Key, ShoppingBag, Download, LogOut, Shield, Clock } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { useUser } from '@/context/UserContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function Account() {
  const { user, isLoggedIn, logout, downloads } = useUser();

  if (!isLoggedIn || !user) {
    return (
      <Layout>
        <div className="container-narrow py-20 text-center">
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <User className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="mb-4 text-2xl font-bold">Sign in to your account</h1>
          <p className="mb-8 text-muted-foreground">
            Access your purchases, downloads, and license keys.
          </p>
          <Button className="btn-primary">
            Sign In
          </Button>
        </div>
      </Layout>
    );
  }

  const stats = [
    { label: 'Products', value: downloads.length, icon: ShoppingBag },
    { label: 'Active Licenses', value: downloads.length, icon: Key },
    { label: 'Downloads', value: downloads.reduce((sum, d) => sum + d.downloadCount, 0), icon: Download },
  ];

  return (
    <Layout>
      <div className="container-wide py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold">Account</h1>
          <p className="text-muted-foreground">
            Manage your profile and view your purchases
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <User className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{user.name}</h2>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                  <span>Account verified</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="mt-6 w-full"
                onClick={logout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid gap-4 sm:grid-cols-3"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-border bg-card p-5"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                );
              })}
            </motion.div>

            {/* License Keys */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-xl border border-border bg-card"
            >
              <div className="flex items-center justify-between border-b border-border p-4">
                <h3 className="font-semibold">Recent License Keys</h3>
                <Link to="/downloads" className="text-sm text-primary hover:underline">
                  View all
                </Link>
              </div>
              
              <div className="divide-y divide-border">
                {downloads.slice(0, 3).map((download) => (
                  <div key={download.id} className="flex items-center justify-between p-4">
                    <div>
                      <p className="font-medium">{download.productTitle}</p>
                      <p className="text-sm text-muted-foreground">
                        {download.licenseType.charAt(0).toUpperCase() + download.licenseType.slice(1)} License
                      </p>
                    </div>
                    <div className="text-right">
                      <code className="text-sm font-mono text-muted-foreground">
                        {download.licenseKey}
                      </code>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Purchases */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-xl border border-border bg-card"
            >
              <div className="flex items-center justify-between border-b border-border p-4">
                <h3 className="font-semibold">Download History</h3>
              </div>
              
              <div className="divide-y divide-border">
                {downloads.slice(0, 5).map((download) => (
                  <div key={download.id} className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                        <Download className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{download.productTitle}</p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {download.purchasedAt}
                        </div>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {download.downloadCount} downloads
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
