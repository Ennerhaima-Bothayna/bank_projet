<?php

namespace App\Http\Controllers;

use App\Models\Client;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function searchByCIN($cin)
    {
        $client = Client::where('cin', $cin)->first();
        
        if (!$client) {
            return response()->json(['error' => 'Client not found'], 404);
        }

        return response()->json($client);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'cin' => 'required|unique:clients|max:8|regex:/^[A-Za-z0-9]+$/',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'gender' => 'required|in:male,female',
            'date_of_birth' => 'required|date',
            'address' => 'required|string',
            'phone_number' => 'required|string|max:20',
            'operator' => 'required|in:ORANGE,IAM,INWI'
        ]);

        $client = Client::create($validated);

        return response()->json($client, 201);
    }

    public function getDailyStats()
    {
        $today = now()->format('Y-m-d');
        $accountsCreatedToday = \App\Models\Account::whereDate('opening_date', $today)->count();
        
        return response()->json([
            'date' => $today,
            'accounts_created' => $accountsCreatedToday
        ]);
    }
}
