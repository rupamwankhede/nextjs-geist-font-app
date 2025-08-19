import mongoose from 'mongoose';

const itinerarySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    days: [
      {
        date: { type: Date },
        activities: [
          {
            time: { type: String },
            location: { type: String },
            notes: { type: String },
          },
        ],
      },
    ],
    isPublic: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Itinerary = mongoose.model('Itinerary', itinerarySchema);
export default Itinerary;

