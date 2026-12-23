import React from 'react';

export const PageSkeleton = () => {
    return (
        <div className="bg-mct-base min-h-screen text-mct-primary flex flex-col pt-36 pb-20 px-6 md:px-12 relative overflow-hidden animate-pulse">
            <div className="container mx-auto max-w-4xl relative z-10 space-y-12">
                <div className="flex flex-col items-center space-y-4">
                    <div className="h-12 w-48 bg-mct-primary/10 rounded-full" />
                    <div className="h-4 w-64 bg-mct-primary/5 rounded-full" />
                    <div className="h-3 w-36 bg-mct-primary/5 rounded-full" />
                </div>

                <div className="h-px bg-mct-primary/10 w-full" />

                <div className="space-y-10">
                    {[1, 2, 3].map((idx) => (
                        <div key={idx} className="space-y-4">
                            <div className="h-6 w-1/3 bg-mct-primary/10 rounded-lg" />
                            <div className="space-y-2">
                                <div className="h-4 w-full bg-mct-primary/5 rounded-lg" />
                                <div className="h-4 w-5/6 bg-mct-primary/5 rounded-lg" />
                                <div className="h-4 w-4/5 bg-mct-primary/5 rounded-lg" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const CardGridSkeleton = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl mx-auto animate-pulse">
            {[1, 2, 3].map((idx) => (
                <div key={idx} className="bg-mct-surface border border-mct-primary/10 rounded-2xl p-4 space-y-4">
                    <div className="aspect-square w-full bg-mct-primary/10 rounded-xl" />
                    <div className="h-5 w-2/3 bg-mct-primary/10 rounded-md" />
                    <div className="h-3 w-1/2 bg-mct-primary/5 rounded-md" />
                </div>
            ))}
        </div>
    );
};
