import Like from './like.model.js';
export const toggleLike = async (artifactId, postId) => {
    const existingLike = await Like.findOne({ artifactId, postId });        
    if (existingLike) { 
        await Like.deleteOne({ _id: existingLike._id });
        return { message: 'Like removed' };
    } else {        
        const newLike = new Like({ artifactId, postId });   
        await newLike.save();   
        return { message: 'Like added' };   
    }   
}