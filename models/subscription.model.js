import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
name: {
type: String,
required: [true, 'Subscription name is required'],
trim: true,
maxlength: 100,
minlength: 3,
},
price: {
type: Number,
required: [true, 'Subscription price is required'],
min: [0,'price should be greater than 0'],
},
currency: {
type: String,
required: [true, 'Currency is required'],
enum: ['USD', 'EUR', 'GBP', 'INR','PKR'], 
default: 'USD',
 },
 frequency: {
type: String,
required: [true, 'Subscription frequency is required'],
enum: ['daily', 'weekly', 'monthly', 'yearly'],

 },

 category:{
type: String,
required: [true, 'Subscription category is required'],
enum: ['Entertainment', 'Utilities', 'Food', 'Health', 'Education', 'Other'],
    trim: true,

 },

 status: {
type: String,
required: [true, 'Subscription status is required'],
enum: ['active', 'cancelled', 'expired'],
default: 'active',
},

startDate: {
type: Date,
required: [true, 'Start date is required'],
validate: {
    validator: function(value) {
        return value <= new Date();
    },
    message: 'Start date cannot be in the future',
},
},

renewalDate: {
type: Date,
validate: {
validator: function(value) {
return value > this.startDate; },
message: 'Renewal date must be after start date',},
},

user: {
type: mongoose.Schema.Types.ObjectId,
ref: 'User',
required: [true, 'User ID is required'],
index: true, // For faster lookups
},
PaymentMethod: {
type: String,
enum: ['credit_card', 'paypal', 'bank_transfer'],
default: 'credit_card',
required: [true, 'Payment method is required'],

},
},

{timestamps: true});

subscriptionSchema.pre('save', function(next){
if (!this.renewalDate) {

    const renewalPeriods={
        daily: 1,
        weekly: 7,
        monthly: 30,
        yearly: 365,
    }

    this.renewalDate = new Date(this.startDate);
    this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);}

    console.log('renewalDate:', this.renewalDate, 'now:', new Date(), 'status:', this.status);
if(this.renewalDate <new Date()) {
    this.status = 'expired';
} 
next();

});
const Subscription = mongoose.model('Subscription', subscriptionSchema);
export default Subscription;