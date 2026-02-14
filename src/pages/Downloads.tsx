import { motion } from 'framer-motion';
import { Download, Key, FileText, Clock, ExternalLink } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { useUser } from '@/context/UserContext';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

export default function Downloads() {
  const { downloads, isLoggedIn } = useUser();

  const handleDownload = (title: string) => {
    toast({
      title: 'Download started',
      description: `${title} is now downloading...`,
    });
  };

  const copyLicenseKey = (key: string) => {
    navigator.clipboard.writeText(key);
    toast({
      title: 'Copied!',
      description: 'License key copied to clipboard.',
    });
  };

  const getLicenseBadgeClass = (type: string) => {
    switch (type) {
      case 'personal':
        return 'license-personal';
      case 'commercial':
        return 'license-commercial';
      case 'extended':
        return 'license-extended';
      default:
        return 'license-personal';
    }
  };

  if (!isLoggedIn) {
    return (
      <Layout>
        <div className="container-narrow py-20 text-center">
          <h1 className="mb-4 text-2xl font-bold">Please sign in</h1>
          <p className="text-muted-foreground">
            Sign in to access your downloads.
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-wide py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold">Downloads</h1>
          <p className="text-muted-foreground">
            Access your purchased products and license keys
          </p>
        </motion.div>

        {downloads.length === 0 ? (
          <div className="py-20 text-center">
            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <FileText className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="mb-4 text-xl font-semibold">No downloads yet</h2>
            <p className="text-muted-foreground">
              Your purchased products will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {downloads.map((download, index) => (
              <motion.div
                key={download.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-semibold">{download.productTitle}</h3>
                      <span className={`license-badge ${getLicenseBadgeClass(download.licenseType)}`}>
                        {download.licenseType.charAt(0).toUpperCase() + download.licenseType.slice(1)} License
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Purchased: {download.purchasedAt}
                      </span>
                      <span className="flex items-center gap-1">
                        <Download className="h-4 w-4" />
                        {download.downloadCount} / {download.maxDownloads} downloads
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2">
                      <Key className="h-4 w-4 text-muted-foreground" />
                      <code className="text-sm font-mono">{download.licenseKey}</code>
                      <button
                        onClick={() => copyLicenseKey(download.licenseKey)}
                        className="text-primary hover:text-primary/80 transition-colors"
                        aria-label="Copy license key"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    </div>

                    <Button
                      onClick={() => handleDownload(download.productTitle)}
                      disabled={download.downloadCount >= download.maxDownloads}
                      className="btn-primary"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>

                {/* Progress bar for downloads remaining */}
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="text-muted-foreground">Downloads remaining</span>
                    <span className="font-medium">
                      {download.maxDownloads - download.downloadCount} left
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-300"
                      style={{
                        width: `${((download.maxDownloads - download.downloadCount) / download.maxDownloads) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
