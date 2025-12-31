import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold text-neutral-900 mb-4">LifeShare</h3>
            <p className="text-sm text-neutral-600">
              Share your life, discover stories. A community-driven platform for authentic life experiences.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-neutral-900 mb-4">Discover</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/?tag=Travel" className="text-neutral-600 hover:text-primary-500">
                  Travel
                </Link>
              </li>
              <li>
                <Link to="/?tag=Food" className="text-neutral-600 hover:text-primary-500">
                  Food
                </Link>
              </li>
              <li>
                <Link to="/?tag=Productivity" className="text-neutral-600 hover:text-primary-500">
                  Productivity
                </Link>
              </li>
              <li>
                <Link to="/?tag=Wellness" className="text-neutral-600 hover:text-primary-500">
                  Wellness
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-neutral-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li><a href="#" className="hover:text-primary-500">About</a></li>
              <li><a href="#" className="hover:text-primary-500">Community Guidelines</a></li>
              <li><a href="#" className="hover:text-primary-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-500">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-neutral-900 mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li><a href="#" className="hover:text-primary-500">Help Center</a></li>
              <li><a href="#" className="hover:text-primary-500">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary-500">Report a Problem</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-neutral-200 text-center text-sm text-neutral-500">
          <p>&copy; 2025 LifeShare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
