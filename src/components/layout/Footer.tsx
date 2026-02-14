import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-sunken">
      <div className="container-wide py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Package className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">Digishop</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Premium digital products for creators, developers, and entrepreneurs.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Products</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/?category=template" className="hover:text-foreground transition-colors">Templates</Link></li>
              <li><Link to="/?category=ebook" className="hover:text-foreground transition-colors">eBooks</Link></li>
              <li><Link to="/?category=audio" className="hover:text-foreground transition-colors">Audio</Link></li>
              <li><Link to="/?category=bundle" className="hover:text-foreground transition-colors">Bundles</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">License Terms</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Affiliates</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Become a Creator</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Digishop. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
