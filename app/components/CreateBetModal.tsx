'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Calendar, DollarSign } from 'lucide-react';
import { Bet } from '../types';

interface CreateBetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (betData: Partial<Bet>) => void;
}

export function CreateBetModal({ isOpen, onClose, onCreate }: CreateBetModalProps) {
  const [description, setDescription] = useState('');
  const [outcomeOptions, setOutcomeOptions] = useState(['', '']);
  const [endDate, setEndDate] = useState('');
  const [creationFee] = useState(2);

  const addOutcome = () => {
    if (outcomeOptions.length < 6) {
      setOutcomeOptions([...outcomeOptions, '']);
    }
  };

  const removeOutcome = (index: number) => {
    if (outcomeOptions.length > 2) {
      setOutcomeOptions(outcomeOptions.filter((_, i) => i !== index));
    }
  };

  const updateOutcome = (index: number, value: string) => {
    const updated = [...outcomeOptions];
    updated[index] = value;
    setOutcomeOptions(updated);
  };

  const handleSubmit = () => {
    if (description && outcomeOptions.every(opt => opt.trim()) && endDate) {
      onCreate({
        description,
        outcomeOptions: outcomeOptions.filter(opt => opt.trim()),
        endTime: new Date(endDate),
      });
      
      // Reset form
      setDescription('');
      setOutcomeOptions(['', '']);
      setEndDate('');
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-gray-900 rounded-xl w-full max-w-2xl glass-effect max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <h2 className="text-2xl font-bold text-white">Create New Bet</h2>
                <p className="text-white/60 mt-1">Set up your prediction market</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
              >
                <X className="w-5 h-5 text-white/70" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Description */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-3">
                  Bet Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What are you betting on? Be specific and clear..."
                  rows={3}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors duration-200 resize-none"
                />
              </div>

              {/* Outcome Options */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-3">
                  Possible Outcomes
                </label>
                <div className="space-y-3">
                  {outcomeOptions.map((outcome, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <input
                        type="text"
                        value={outcome}
                        onChange={(e) => updateOutcome(index, e.target.value)}
                        placeholder={`Option ${index + 1}`}
                        className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors duration-200"
                      />
                      {outcomeOptions.length > 2 && (
                        <button
                          onClick={() => removeOutcome(index)}
                          className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors duration-200"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  {outcomeOptions.length < 6 && (
                    <button
                      onClick={addOutcome}
                      className="flex items-center space-x-2 text-white/60 hover:text-white transition-colors duration-200"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add outcome</span>
                    </button>
                  )}
                </div>
              </div>

              {/* End Date */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-3">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  End Date
                </label>
                <input
                  type="datetime-local"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={new Date().toISOString().slice(0, 16)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40 transition-colors duration-200"
                />
              </div>

              {/* Creation Fee */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-5 h-5 text-green-400" />
                    <span className="text-white font-medium">Creation Fee</span>
                  </div>
                  <span className="text-white font-bold">${creationFee} USDC</span>
                </div>
                <p className="text-white/60 text-sm mt-2">
                  This fee covers smart contract deployment and ensures serious market creation.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex space-x-4 p-6 border-t border-white/10">
              <button
                onClick={onClose}
                className="flex-1 btn-secondary py-3 rounded-lg font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!description || !outcomeOptions.every(opt => opt.trim()) || !endDate}
                className="flex-1 btn-primary py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Bet (${creationFee} USDC)
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
