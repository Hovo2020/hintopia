import { connectToDB } from "@utils/database";
import Prompt from "@models/prompt";

// Get for read
export const GET = async (request, { params }) => {
    try {
        const { id } = await params;
        console.log('id', id);

        await connectToDB();
        const prompt = await Prompt.findById(id)
            .populate('creator');
        console.log('prompt', JSON.stringify(prompt));

        if(!prompt) {
            return new Response(JSON.stringify(prompt), { status: 404 })
        }

        return new Response(JSON.stringify(prompt), { status: 200 });
    } catch (error) {
        return new Response("Failed to fetch prompt", { status: 500 });
    }

};

// PATCH for update
export const PATCH = async (request, { params }) => {
    const { prompt, tag } = await request.json();
    const { id } = await params;
    try {
        const existPrompt = await Prompt.findById(id);

        if(!existPrompt)
            return new Response("Prompt not found", { status: 404 });

        existPrompt.prompt = prompt;
        existPrompt.tag = tag;

        await existPrompt.save();

        return new Response(JSON.stringify(existPrompt), { status: 200 });
    }
    catch(error) {
        return new Response("Error during to update prompt", { status: 500 });
    }
}

// DELETE
export const DELETE = async (request, { params }) => {
    
    try {
        await connectToDB();

        const { id } = await params;
        await Prompt.findByIdAndDelete(id);

        return new Response("Prompt deleted successfully");
    } catch (error) {
        return new Response("Failed to remove the prompt", { status: 500 });        
    }
}