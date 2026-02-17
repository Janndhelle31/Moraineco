<?php

namespace App\Events;

use App\Models\Part;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class LowStockDetected
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public Part $part;

    public function __construct(Part $part)
    {
        $this->part = $part;
    }

    public function broadcastOn(): array
    {
        return [
            new PrivateChannel('inventory'),
        ];
    }
}