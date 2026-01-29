import api from './api';
import { TourInput } from '../shared/validators';

export interface Tour extends TourInput {
  id: string;
  organizationId: string;
  createdAt: string;
}

export const tourService = {
  getMyTours: async (): Promise<Tour[]> => {
    const response = await api.get('/my-tours');
    return response.data;
  },

  createTour: async (data: TourInput): Promise<Tour> => {
    const response = await api.post('/my-tours', data);
    return response.data;
  },

  getTourById: async (id: string): Promise<Tour> => {
    const response = await api.get(`/tours/${id}`);
    return response.data;
  },

  updateTour: async (id: string, data: TourInput): Promise<Tour> => {
    const response = await api.put(`/my-tours/${id}`, data);
    return response.data;
  },

  deleteTour: async (id: string): Promise<void> => {
    await api.delete(`/my-tours/${id}`);
  }
};
