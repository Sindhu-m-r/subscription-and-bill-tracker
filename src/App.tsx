import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AddSubscriptionModal } from './components/AddSubscriptionModal';
import { SubscriptionCard } from './components/SubscriptionCard';
import { SearchBar } from './components/SearchBar';
import { Subscription } from './types/subscription';
import { loadSubscriptions, saveSubscriptions } from './utils/localStorage';

function App() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const savedSubscriptions = loadSubscriptions();
    setSubscriptions(savedSubscriptions);
  }, []);

  const handleAddSubscription = (subscription: Omit<Subscription, 'id'>) => {
    const newSubscription: Subscription = {
      ...subscription,
      id: Date.now().toString(),
    };
    
    const updatedSubscriptions = [...subscriptions, newSubscription];
    setSubscriptions(updatedSubscriptions);
    saveSubscriptions(updatedSubscriptions);
    setIsModalOpen(false);
  };

  const handleUpdateSubscription = (updatedSubscription: Subscription) => {
    const updatedSubscriptions = subscriptions.map(sub =>
      sub.id === updatedSubscription.id ? updatedSubscription : sub
    );
    setSubscriptions(updatedSubscriptions);
    saveSubscriptions(updatedSubscriptions);
  };

  const handleDeleteSubscription = (id: string) => {
    const updatedSubscriptions = subscriptions.filter(sub => sub.id !== id);
    setSubscriptions(updatedSubscriptions);
    saveSubscriptions(updatedSubscriptions);
  };

  // Filter and sort subscriptions based on search query
  const filteredAndSortedSubscriptions = React.useMemo(() => {
    if (!searchQuery.trim()) {
      return subscriptions;
    }

    const query = searchQuery.toLowerCase().trim();
    const matched: Subscription[] = [];
    const unmatched: Subscription[] = [];

    subscriptions.forEach(subscription => {
      if (subscription.name.toLowerCase().includes(query)) {
        matched.push(subscription);
      } else {
        unmatched.push(subscription);
      }
    });

    return [...matched, ...unmatched];
  }, [subscriptions, searchQuery]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navbar onAddSubscription={() => setIsModalOpen(true)} />
      
      <main className="container mx-auto px-4 py-8">
        {subscriptions.length > 0 && (
          <div className="mb-8">
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              subscriptionCount={subscriptions.length}
            />
          </div>
        )}

        {subscriptions.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <div className="text-6xl mb-6">📱</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                No Subscriptions Yet
              </h3>
              <p className="text-gray-600 mb-8">
                Start tracking your recurring payments and bills by adding your first subscription.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Add Your First Subscription
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredAndSortedSubscriptions.map((subscription, index) => {
              const isMatched = searchQuery.trim() && 
                subscription.name.toLowerCase().includes(searchQuery.toLowerCase().trim());
              
              return (
              <SubscriptionCard
                key={subscription.id}
                subscription={subscription}
                onUpdate={handleUpdateSubscription}
                onDelete={handleDeleteSubscription}
                isHighlighted={isMatched}
              />
              );
            })}
          </div>
        )}
      </main>

      <AddSubscriptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddSubscription}
      />
    </div>
  );
}

export default App;