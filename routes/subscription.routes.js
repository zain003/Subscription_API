import {Router} from 'express';
import authorize from '../middlewares/auth.middleware.js';
import { createSubscription, getUserSubscriptions, deleteSubscription, updateSubscription, 
    getSubscriptionById, getAllSubscriptions, renewSubscription, 
    cancelledSubscription } from '../controller/subscription.controller.js';

const subscriptionRouter = Router();

subscriptionRouter.get('/', authorize, getAllSubscriptions);
subscriptionRouter.get('/:id', authorize, getSubscriptionById);
subscriptionRouter.post('/', authorize, createSubscription);
subscriptionRouter.put('/:id', authorize, updateSubscription);
subscriptionRouter.delete('/:id', authorize, deleteSubscription);
subscriptionRouter.put('/:id/cancel', authorize, cancelledSubscription )
subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions)
subscriptionRouter.get('/upcoming-renewals', authorize, renewSubscription);

export default subscriptionRouter;