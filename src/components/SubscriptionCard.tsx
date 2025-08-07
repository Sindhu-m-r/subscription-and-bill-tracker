import React, { useState } from 'react';
import { Calendar, DollarSign, Clock, Eye, Plus, Trash2, X } from 'lucide-react';
import { Subscription } from '../types/subscription';
import { calculateEndDate, calculateRemainingTime, formatCurrency, formatDate } from '../utils/dateUtils';

interface SubscriptionCardProps {
  subscription: Subscription;
  onUpdate: (subscription: Subscription) => void;
  onDelete: (id: string) => void;
  isHighlighted?: boolean;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  subscription,
  onUpdate,
  onDelete,
  isHighlighted = false,
}) => {
  const [isTracking, setIsTracking] = useState(false);
  const [isExtending, setIsExtending] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [additionalMonths, setAdditionalMonths] = useState('');

  const endDate = calculateEndDate(subscription.startDate, subscription.months);
  const remainingTime = calculateRemainingTime(endDate);
  const totalAmount = subscription.amount * subscription.months;
  
  // Check if endDate is valid before creating Date object
  const parsedEndDate = new Date(endDate);
  const isExpired = endDate === '' || isNaN(parsedEndDate.getTime()) ? true : parsedEndDate < new Date();

  const handleExtend = () => {
    const months = parseInt(additionalMonths);
    if (months > 0) {
      const updatedSubscription = {
        ...subscription,
        months: subscription.months + months,
      };
      onUpdate(updatedSubscription);
      setIsExtending(false);
      setAdditionalMonths('');
    }
  };

  const handleDelete = () => {
    onDelete(subscription.id);
    setIsDeleting(false);
  };

  return (
    <>
      <div className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-l-4 ${
        isExpired ? 'border-red-500' : 'border-blue-500'
      } ${isHighlighted ? 'ring-2 ring-blue-300 shadow-blue-100' : ''}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-xl font-bold truncate ${
              isHighlighted ? 'text-blue-800' : 'text-gray-800'
            }`}>
              {subscription.name}
            </h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              isExpired 
                ? 'bg-red-100 text-red-700' 
                : 'bg-green-100 text-green-700'
            }`}>
              {isExpired ? 'Expired' : 'Active'}
            </span>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center space-x-3 text-gray-600">
              <DollarSign className="w-5 h-5" />
              <span className="font-semibold text-lg text-gray-800">{formatCurrency(subscription.amount)}/month</span>
            </div>
            
            <div className="flex items-center space-x-3 text-gray-600">
              <Calendar className="w-5 h-5" />
              <span>Started: {formatDate(subscription.startDate)}</span>
            </div>
            
            <div className="flex items-center space-x-3 text-gray-600">
              <Clock className="w-5 h-5" />
              <span>{subscription.months} months duration</span>
            </div>
          </div>

          {isTracking && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 mb-6 border border-blue-200">
              <h4 className="font-semibold text-gray-800 mb-3">📊 Subscription Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">End Date:</span>
                  <span className="font-medium text-gray-800">{formatDate(endDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-medium text-gray-800">{formatCurrency(totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-medium ${isExpired ? 'text-red-600' : 'text-green-600'}`}>
                    {isExpired ? 'Expired' : remainingTime}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="flex space-x-2">
            <button
              onClick={() => setIsTracking(!isTracking)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all ${
                isTracking
                  ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>{isTracking ? 'Hide' : 'Track'}</span>
            </button>
            
            <button
              onClick={() => setIsExtending(true)}
              className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-xl font-medium hover:bg-green-200 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Extend</span>
            </button>
            
            <button
              onClick={() => setIsDeleting(true)}
              className="flex items-center justify-center px-4 py-2 bg-red-100 text-red-700 rounded-xl font-medium hover:bg-red-200 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Extend Modal */}
      {isExtending && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsExtending(false)} />
          
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800">Extend Subscription</h3>
              <button
                onClick={() => setIsExtending(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-600 mb-4">
                How many additional months would you like to extend <strong>{subscription.name}</strong>?
              </p>
              
              <div className="mb-6">
                <input
                  type="number"
                  value={additionalMonths}
                  onChange={(e) => setAdditionalMonths(e.target.value)}
                  placeholder="Enter months"
                  min="1"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setIsExtending(false)}
                  className="flex-1 px-6 py-3 border border-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleExtend}
                  disabled={!additionalMonths || parseInt(additionalMonths) <= 0}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Extend
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsDeleting(false)} />
          
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm">
            <div className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Delete Subscription</h3>
                <p className="text-gray-600">
                  Are you sure you want to delete <strong>{subscription.name}</strong>? This action cannot be undone.
                </p>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setIsDeleting(false)}
                  className="flex-1 px-6 py-3 border border-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};