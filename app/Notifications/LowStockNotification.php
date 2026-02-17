<?php

namespace App\Notifications;

use App\Models\Part;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class LowStockNotification extends Notification implements ShouldQueue
{
    use Queueable;

    protected Part $part;

    public function __construct(Part $part)
    {
        $this->part = $part;
    }

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Low Stock Alert: ' . $this->part->name)
            ->line('The following part is running low on stock:')
            ->line('Part: ' . $this->part->name)
            ->line('Part Number: ' . $this->part->part_number)
            ->line('Current Stock: ' . $this->part->stock_quantity)
            ->line('Minimum Level: ' . $this->part->min_stock_level)
            ->action('View Part', url('/parts/' . $this->part->id))
            ->line('Please reorder soon to avoid stockouts.');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'part_id' => $this->part->id,
            'part_name' => $this->part->name,
            'part_number' => $this->part->part_number,
            'current_stock' => $this->part->stock_quantity,
            'min_level' => $this->part->min_stock_level,
        ];
    }
}