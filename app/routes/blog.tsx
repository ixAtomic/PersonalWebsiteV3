import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import React from 'react';
import { useNavigate } from 'react-router';

export default function Blog() {
    const navigate = useNavigate();
    return (
        <>
            <h3 className="text-2xl font-semibold mb-4">Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
                <h4 className="font-semibold">Deploying secure services</h4>
                <p className="text-sm mt-2">A short preview about building secure services with authentication and observability.</p>
                <div className="mt-4">
                <Button label="Read More" onClick={() => navigate('/blog')} />
                </div>
            </Card>

            <Card>
                <h4 className="font-semibold">Self-hosting automation</h4>
                <p className="text-sm mt-2">Notes on running n8n, backups, and managing self-hosted services.</p>
                <div className="mt-4">
                <Button label="Read More" onClick={() => navigate('/blog')} />
                </div>
            </Card>

            <Card>
                <h4 className="font-semibold">Scaling Rust backends</h4>
                <p className="text-sm mt-2">Lessons from building concurrent microservices in Rust.</p>
                <div className="mt-4">
                <Button label="Read More" onClick={() => navigate('/blog')} />
                </div>
            </Card>
            </div>
        </>
    );
}
