<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\folder;

class FolderController extends Controller
{


    public function store(Request $request)
    {
        //validate form
        $validated = $request->validate([
            'folder_name' => 'required|string|max:255',
        ]);
        //create folder
        folder::create($validated);

        return redirect()->back()->with('success', 'Folder created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
