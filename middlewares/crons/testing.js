import cron from 'node-cron';
export const testing = cron.schedule('21 35 * * *', () => {   
    console.log('Running a task every minute');
});
export default testing; 
