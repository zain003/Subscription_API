import { workflowClient } from '../config/upstash.js';
import Subscription from '../models/subscription.model.js';
import { SERVER_URL } from '../config/env.js';


export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user._id // Associate the subscription with the authenticated user
    });

    const {workflowRunId}=await workflowClient.trigger({
        url: `${SERVER_URL}/api/v1/workflows/subscriptions/reminder`,
        body: {
            subscriptionId: subscription._id
            },
        headers: {
            'Content-Type': 'application/json',
           
    },
retries: 0});
res.status(201).json({
        success: true,
        message: 'Workflow triggered successfully',
        data: {
            subscription,
            workflowRunId
        }
        });


   
  } catch (error) {
    next(error);
  }
};

export const getAllSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find();
    res.status(200).json({
      success: true,
      message: 'Subscriptions fetched successfully',
      data: {
        subscriptions
      }
    });
  } catch (error) {
    next(error);
  }
}
export const getSubscriptionById = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id);
    if (!subscription) {
      const error = new Error('Subscription not found');
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({
      success: true,
      message: 'Subscription fetched successfully',
      data: {
        subscription
      }
    });
  } catch (error) {
    next(error);
  }
}
export const updateSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findByIdAndUpdate(req.params.id, req.body
        , { new: true, runValidators: true });              
    if (!subscription) {
      const error = new Error('Subscription not found');
      error.statusCode = 404;
      throw error;
    }   
    res.status(200).json({
      success: true,
      message: 'Subscription updated successfully',
      data: {
        subscription
      }
    });
    } catch (error) {
    next(error);
    }
}
export const deleteSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.findByIdAndDelete(req.params.id);
        if (!subscription) {
        const error = new Error('Subscription not found');
        error.statusCode = 404;
        throw error;
        }
        res.status(200).json({
        success: true,
        message: 'Subscription deleted successfully'
        });
    } catch (error) {
        next(error);
    }
    }

export const getUserSubscriptions = async (req, res, next) => {
  try {
const userId=req.user.id || req.user._id; // Ensure user ID is taken from the authenticated user

    const subscriptions = await Subscription.find({ user: req.params.id });
    if(userId !== req.params.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view these subscriptions'
      });
    }
    res.status(200).json({
      success: true,
      message: 'User subscriptions fetched successfully',
      data: subscriptions
      
    });
  } catch (error) {
    next(error);
  }
}

export const cancelledSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findByIdAndUpdate(req.params.id, { status: 'cancelled' }, { new: true });
    if (!subscription) {
      const error = new Error('Subscription not found');
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({
      success: true,
      message: 'Subscription cancelled successfully',
      data: {
        subscription
      }
    });
  } catch (error) {
    next(error);
  }
}

export const renewSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findByIdAndUpdate(req.params.id, { status: 'active' }, { new: true });
    if (!subscription) {
      const error = new Error('Subscription not found');
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({
      success: true,
      message: 'Subscription renewed successfully',
      data: {
        subscription
      }
    });
  } catch (error) {
    next(error);
  }
}


