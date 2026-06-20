<?php

namespace App\Http\Controllers;

use App\Models\Account;
use App\Models\Client;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AccountController extends Controller
{
    private function generateAccountNumber()
    {
        do {
            $numbers = str_pad(mt_rand(1, 999999999999), 12, '0', STR_PAD_LEFT);
            $letter = chr(mt_rand(65, 90)); 
            $accountNumber = $numbers . $letter;
        } while (Account::where('account_number', $accountNumber)->exists());

        return $accountNumber;
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'client_id' => 'required|exists:clients,id',
            'initial_deposit' => 'nullable|numeric|min:0'
        ]);

        $account = Account::create([
            'account_number' => $this->generateAccountNumber(),
            'client_id' => $validated['client_id'],
            'balance' => $validated['initial_deposit'] ?? 0,
            'opening_date' => now(),
            'status' => 'active'
        ]);

        return response()->json($account, 201);
    }

    public function createAccountForClient(Request $request)
    {
        
        $clientData = $request->validate([
            'cin' => 'required|unique:clients|size:8',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'gender' => 'required|in:male,female',
            'date_of_birth' => 'required|date',
            'address' => 'required|string',
            'phone_number' => 'required|string|max:20',
            'operator' => 'required|in:ORANGE,IAM,INWI',
            'initial_deposit' => 'nullable|numeric|min:0'
        ]);

        
        $client = Client::create($clientData);

        
        $account = Account::create([
            'account_number' => $this->generateAccountNumber(),
            'client_id' => $client->id,
            'balance' => $clientData['initial_deposit'] ?? 0,
            'opening_date' => now(),
            'status' => 'active'
        ]);

        return response()->json([
            'client' => $client,
            'account' => $account
        ], 201);
    }
}
